<template>
  <div class="min-h-screen bg-background">
    <!-- Header -->
    <header class="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
      <div class="container mx-auto flex h-16 items-center justify-between px-4">
        <div class="flex items-center gap-8">
          <h1 class="text-xl font-bold text-primary">Онлайн платформа бронирования и управления ресурсами в коворкингах и библиотеках</h1>
          
          <nav class="hidden md:flex items-center gap-6">
            <router-link
              to="/user/resources"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Ресурсы
            </router-link>
            <router-link
              to="/user/bookings"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Мои бронирования
            </router-link>
            <router-link
              to="/user/profile"
              class="text-sm font-medium transition-colors hover:text-primary"
              active-class="text-primary"
            >
              Профиль
            </router-link>
          </nav>
        </div>

        <div class="flex items-center gap-4">
          <div class="hidden md:block text-sm text-muted-foreground">
            {{ authStore.user?.name }}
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

// Ensure all hooks are called at the top level
authStore.initAuth()
</script>
