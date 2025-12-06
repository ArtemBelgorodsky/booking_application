<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
    <base-card class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-foreground mb-2">Регистрация</h1>
        <p class="text-muted-foreground">Создайте новый аккаунт</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <base-input
          id="name"
          v-model="name"
          type="text"
          label="Имя"
          placeholder="Иван Петров"
          required
        />

        <base-input
          id="email"
          v-model="email"
          type="email"
          label="Email"
          placeholder="user@example.com"
          required
        />

        <base-input
          id="phone"
          v-model="phone"
          type="tel"
          label="Телефон"
          placeholder="+7 (999) 123-45-67"
          required
        />

        <base-input
          id="company"
          v-model="company"
          type="text"
          label="Компания"
          placeholder="ООО 'Инновации'"
        />

        <base-input
          id="password"
          v-model="password"
          type="password"
          label="Пароль"
          placeholder="••••••••"
          required
        />

        <base-input
          id="confirmPassword"
          v-model="confirmPassword"
          type="password"
          label="Подтверждение пароля"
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
          {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
        </base-button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-muted-foreground">
          Уже есть аккаунт?
          <router-link to="/login" class="text-primary hover:underline font-medium">
            Войти
          </router-link>
        </p>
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

const name = ref('')
const email = ref('')
const phone = ref('')
const company = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''

  if (password.value !== confirmPassword.value) {
    error.value = 'Пароли не совпадают'
    return
  }

  if (password.value.length < 6) {
    error.value = 'Пароль должен содержать минимум 6 символов'
    return
  }

  loading.value = true

  try {
    const result = authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      phone: phone.value,
      company: company.value || 'Фриланс',
    })

    if (result.success) {
      router.push('/user/resources')
    } else {
      error.value = result.error
    }
  } finally {
    loading.value = false
  }
}
</script>