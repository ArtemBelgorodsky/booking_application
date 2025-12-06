<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
    <base-card class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-foreground mb-2">Добро пожаловать</h1>
        <p class="text-muted-foreground">Войдите в систему бронирования</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <base-input
          id="email"
          v-model="email"
          type="email"
          label="Email"
          placeholder="user@example.com"
          required
        />

        <base-input
          id="password"
          v-model="password"
          type="password"
          label="Пароль"
          placeholder="••••••••"
          required
        />

        <div v-if="error" class="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
          {{ error }}
        </div>

        <base-button
          type="submit"
          variant="primary"
          size="lg"
          class="w-full"
          :disabled="loading"
        >
          {{ loading ? 'Вход...' : 'Войти' }}
        </base-button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-muted-foreground">
          Нет аккаунта?
          <router-link to="/register" class="text-primary hover:underline font-medium">
            Зарегистрироваться
          </router-link>
        </p>
      </div>

      <div class="mt-8 p-4 bg-muted rounded-lg text-sm text-muted-foreground">
        <p class="font-medium mb-2">Тестовые аккаунты:</p>
        <p>Пользователь: user@example.com / user123</p>
        <p>Администратор: admin@example.com / admin123</p>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseCard from '@/components/BaseCard.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const result = authStore.login(email.value, password.value)
    
    if (result.success) {
      if (result.user.role === 'admin') {
        router.push('/admin')
      } else {
        router.push('/user/resources')
      }
    } else {
      error.value = result.error
    }
  } finally {
    loading.value = false
  }
}
</script>
