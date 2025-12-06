<template>
  <div class="min-h-screen bg-background">
    <!-- Header -->
    <header class="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
      <div class="container mx-auto flex h-16 items-center justify-between px-4">
        <div class="flex items-center gap-8">
          <h1 class="text-xl font-bold text-primary">Админ-панель</h1>
          
          <nav class="hidden md:flex items-center gap-6">
            <router-link
              to="/admin/dashboard"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Дашборд
            </router-link>
            <router-link
              to="/admin/resources"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Ресурсы
            </router-link>
            <router-link
              to="/admin/bookings"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Бронирования
            </router-link>
            <router-link
              to="/admin/users"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Пользователи
            </router-link>
          </nav>
        </div>

        <div class="flex items-center gap-4">
          <div class="hidden md:flex items-center gap-2">
            <span class="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">Администратор</span>
            <span class="text-sm text-muted-foreground">{{ authStore.user?.name }}</span>
          </div>
          <base-button variant="ghost" size="sm" @click="handleLogout">
            Выйти
          </base-button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseButton from '@/components/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

// Initialize auth at the top level
authStore.initAuth()
</script>
